import { list } from "./data";

export async function GET() {
  return Response.json(list);
}

export async function POST(request: Request) {
  const ele = await request.json();
  const eleID = list.length + 1;
  const newEle = {
    id: eleID,
    text: `${ele.text} ${eleID}`,
  };
  list.push(newEle);
  return new Response(JSON.stringify(newEle), {
    headers: { "Content-Type": "application/json" },
    status: 201,
  });
}

// export async function PUT(
//   request: Request,
//   { params }: { params: Promise<{ id: string }> },
// ) {
//   const { id } = await params;
//   const { text } = await request.json();

//   const idx = list.findIndex((listItem) => listItem.id === parseInt(id));
//   list[idx].text = text;

//   return Response.json(list[idx]);
// }

// export async function DELETE(
//   _request: Request,
//   { params }: { params: Promise<{ id: string }> },
// ) {
//   const { id } = await params;

//   const idx = list.findIndex((listItem) => listItem.id === parseInt(id));
//   const deletedItem = list[idx];
//   list.splice(idx, 1);
//   return Response.json(deletedItem);
// }
