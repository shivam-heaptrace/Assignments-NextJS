import users from "./data";
import { NextRequest } from "next/server";

export const dynamic = "force-static";
export const revalidate = 10;

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get("id");
  const filteredUsers = id ? users.filter((user) => user.id === id) : users;
  return Response.json(filteredUsers);
}
