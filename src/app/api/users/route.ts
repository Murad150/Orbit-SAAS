import { NextResponse, type NextRequest } from "next/server";
import { StoreError, createUser, deleteUsers, listUsers, updateUser } from "@/lib/server/userStore";
import { userFormSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

function validationError(issues: Record<string, string[] | undefined>) {
  return NextResponse.json(
    { error: "Please check the highlighted fields.", issues },
    { status: 422 },
  );
}

function handleStoreError(error: unknown) {
  if (error instanceof StoreError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
}

export async function GET() {
  const users = await listUsers();
  return NextResponse.json({ users });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = userFormSchema.safeParse(body);
  if (!parsed.success) {
    return validationError(parsed.error.flatten().fieldErrors);
  }

  try {
    const user = await createUser(parsed.data);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return handleStoreError(error);
  }
}

export async function PUT(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing user id." }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  const parsed = userFormSchema.safeParse(body);
  if (!parsed.success) {
    return validationError(parsed.error.flatten().fieldErrors);
  }

  try {
    const user = await updateUser(id, parsed.data);
    return NextResponse.json({ user });
  } catch (error) {
    return handleStoreError(error);
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const single = searchParams.get("id");
  const many = searchParams.get("ids");
  const ids = single ? [single] : many ? many.split(",").filter(Boolean) : [];

  if (ids.length === 0) {
    return NextResponse.json({ error: "Missing user id." }, { status: 400 });
  }

  try {
    const deleted = await deleteUsers(ids);
    return NextResponse.json({ deleted });
  } catch (error) {
    return handleStoreError(error);
  }
}
