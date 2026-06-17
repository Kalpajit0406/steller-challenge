import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const address = searchParams.get("addr");

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 });
  }

  try {
    const friendbotUrl = `https://friendbot.stellar.org/?addr=${address}`;
    const res = await fetch(friendbotUrl);

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { error: `Friendbot responded with error: ${errText}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error("Error proxying Friendbot request:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to contact Friendbot server." },
      { status: 500 }
    );
  }
}
