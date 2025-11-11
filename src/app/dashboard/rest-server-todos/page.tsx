export const dynamic = "force-dynamic";
export const revalidate = 0;

import prisma from "@/lib/prisma";
import { NewTodo, TodoGrid } from "@/modules/dashboard";

export const metadata = {
  title: "ServerActionsTodos",
  description: "ServerActionsTodos",
};

export default async function NamePage() {
  const todos = await prisma.todo.findMany();

  return (
    <div>
      <div className="w-full px-3 mx-5 mb-5">
        <NewTodo />
      </div>
      <TodoGrid todos={todos} />
    </div>
  );
}
