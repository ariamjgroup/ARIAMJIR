import { prisma } from "./prisma";

export async function getHeroes() {
  return prisma.hero.findMany({
    orderBy: {
      sortOrder: "asc",
    },
  });
}

export async function getActiveHeroes() {
  return prisma.hero.findMany({
    where: {
      active: true,
    },
    orderBy: {
      sortOrder: "asc",
    },
  });
}

export async function createHero(data: {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  image: string;
}) {
  return prisma.hero.create({
    data,
  });
}

export async function updateHero(
  id: string,
  data: {
    title: string;
    subtitle: string;
    buttonText: string;
    buttonLink: string;
    image: string;
    active: boolean;
  }
) {
  return prisma.hero.update({
    where: {
      id,
    },
    data,
  });
}

export async function deleteHero(id: string) {
  return prisma.hero.delete({
    where: {
      id,
    },
  });
}