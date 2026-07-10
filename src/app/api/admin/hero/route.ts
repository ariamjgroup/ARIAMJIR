import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const heroes = await prisma.hero.findMany({
      orderBy: {
        sortOrder: "asc",
      },
    });

    return NextResponse.json(heroes);
  } catch (e) {
    return NextResponse.json(
      { error: "Load failed" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const hero = await prisma.hero.create({
      data: {
        title: body.title,
        subtitle: body.subtitle,
        buttonText: body.buttonText,
        buttonLink: body.buttonLink,
        image: body.image,
        active: true,
        sortOrder: 0,
      },
    });

    return NextResponse.json(hero);
  } catch (e) {
    console.error(e);

    return NextResponse.json(
      { error: "Create failed" },
      { status: 500 }
    );
  }
}