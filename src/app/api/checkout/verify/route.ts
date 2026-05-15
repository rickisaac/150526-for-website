import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { orderId, status } = await req.json();

    if (!orderId) {
      return NextResponse.json({ message: "Missing order ID" }, { status: 400 });
    }

    // Update order status
    // If it's a simulated order, it might use the DB ID directly instead of Razorpay ID
    const updatedOrder = await prisma.order.updateMany({
      where: {
        OR: [
          { razorpayId: orderId },
          { id: orderId }
        ]
      },
      data: { status }
    });

    return NextResponse.json({ message: "Order updated successfully" });
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      { message: "An error occurred during verification" },
      { status: 500 }
    );
  }
}
