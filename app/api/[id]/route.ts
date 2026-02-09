// export async function DELETE(
//   _request: Request,
//   { params }: { params: { id: string } }
// ) {
//   const { id } = params;

//   const idx = list.findIndex(item => item.id === Number(id));
//   const deletedItem = list[idx];
//   list.splice(idx, 1);

//   return Response.json(deletedItem);
// }

import { list } from "../data";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { text } = await request.json();

  const idx = list.findIndex((listItem) => listItem.id === parseInt(id));
  if (idx !== -1) {
    list[idx].text = text;
    return Response.json(list[idx]);
  }
  return Response.json("Element doesn't exist");
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const idx = list.findIndex((listItem) => listItem.id === parseInt(id));
  if (idx !== -1) {
    const deletedItem = list[idx];
    list.splice(idx, 1);
    return Response.json(deletedItem);
  }
  return Response.json("Element doesn't exist");
}
