import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  req: NextRequest,
  { params }: Context
) {
  const { id } = await params;

  const brand = await prisma.brand.findUnique({
    where: { id },
  });

  if (!brand) {
    return NextResponse.json(
      { error: "Brand not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(brand);
}

export async function PUT(
  req: NextRequest,
  { params }: Context
) {
  const { id } = await params;

  const body = await req.json();

  const brand = await prisma.brand.update({
    where: { id },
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
}

export async function DELETE(
  req: NextRequest,
  { params }: Context
) {
  const { id } = await params;

  await prisma.brand.delete({
    where: { id },
  });

  return NextResponse.json({
    success: true,
  });
}