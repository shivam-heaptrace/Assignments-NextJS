import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const response = new NextResponse("<h1>Hello World</h1>", {
    headers: {
      "Content-Type": "text/html",
    },
  });

  let theme = request.cookies.get("theme");
  console.log(theme);

  if (!theme) {
    response.cookies.set("theme", "dark");
  }

  return response;
}
