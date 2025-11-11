"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const sleep = async (seconds: number = 0) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, seconds * 1000);
  });
};

export const toggleTodo = async (id: string, complete: boolean) => {
  await sleep(3);
  const existTodo = await prisma.todo.findFirst({ where: { id } });

  if (!existTodo) throw "Selected Todo does not exist";

  const updatedTodo = await prisma.todo.update({
    where: { id },
    data: { complete },
  });

  revalidatePath("/dashboard/rest-server-todos");

  return updatedTodo;
};

export const createTodo = async (description: string) => {
  try {
    const newTodo = await prisma.todo.create({ data: { description } });
    revalidatePath("/dashboard/rest-server-todos");
    return newTodo;
  } catch (error) {
    return {
      message: "Error creating new todo",
    };
  }
};

export const deleteCompletedTodoAction = async (e?: any) => {
  try {
    await prisma.todo.deleteMany({
      where: { complete: true },
    });
    revalidatePath("/dashboard/rest-server-todos");
  } catch (error) {
    return {
      message: "Error creating new todo",
    };
  }
};
