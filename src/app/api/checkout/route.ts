import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const { items, totalAmount } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    // 1. Create Order in Database
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        totalAmount,
        status: "PENDING",
        items: {
          create: items.map((item: any) => ({
            serviceId: item.id,
            price: item.price,
          }))
        }
      }
    });

    // 2. Setup Razorpay
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    // Fallback for testing without keys
    if (!key_id || !key_secret || key_id === "placeholder") {
      console.log("Razorpay keys missing, returning simulated order for testing");
      return NextResponse.json({
        id: order.id,
        currency: "INR",
        amount: totalAmount * 100,
        simulated: true // Flag to tell frontend to just mark as success
      });
    }

    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    // 3. Create Razorpay Order
    const options = {
      amount: Math.round(totalAmount * 100), // amount in smallest currency unit
      currency: "INR",
      receipt: order.id,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // 4. Update order with Razorpay ID
    await prisma.order.update({
      where: { id: order.id },
      data: { razorpayId: razorpayOrder.id }
    });

    return NextResponse.json({
      id: razorpayOrder.id,
      currency: razorpayOrder.currency,
      amount: razorpayOrder.amount,
      dbOrderId: order.id,
      key: key_id,
      simulated: false
    });

  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { message: "An error occurred during checkout" },
      { status: 500 }
    );
  }
}
