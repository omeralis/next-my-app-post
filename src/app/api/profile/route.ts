//  import { getBearer, verifyJwt } from "@/app/lib/jwt";
// import { NextResponse } from "next/server";
 
// export async function GET(req: Request) {
//   const token = getBearer(req);
//   if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

//   const payload = await verifyJwt(token);
//   if (!payload) return NextResponse.json({ message: "Invalid or expired token" }, { status: 401 });

//   return NextResponse.json({ message: "OK", user: payload });
// }
