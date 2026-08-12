import { deleteGroup, getGroupById, UpdateGroup } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const group = getGroupById(id);

  if (!group) {
    return NextResponse.json(
      { error: "Group does not exist" },
      { status: 404 }
    );
  }

  return NextResponse.json(group);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const body = await request.json();

  const updated = UpdateGroup(id, body);

  if (!updated) {
    return NextResponse.json(
      { error: "Group does not exist" },
      { status: 404 }
    );
  }

  return NextResponse.json(updated);
}

export async function DELETE(request:Request, {params} : {params: {id: string}}) {
    const deleted = deleteGroup(params.id);

    if (!deleted) {
    return NextResponse.json(
      { error: "Group does not exist" },
      { status: 404 }
    );
  }

  return NextResponse.json({message: "Group deleted successfully"});
}