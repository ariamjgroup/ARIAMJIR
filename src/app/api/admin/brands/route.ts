import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const brands = await prisma.brand.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });

    return NextResponse.json(brands);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to load brands" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const brand = await prisma.brand.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description ?? "",
        logo: body.logo ?? "",
        sortOrder: Number(body.sortOrder ?? 0),
        active: Boolean(body.active),
      },
    });

    return NextResponse.json(brand);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create brand" },
      { status: 500 }
    );
  }
}