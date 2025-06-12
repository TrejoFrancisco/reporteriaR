import { authOptions } from "@/src/lib/authOptions";
import { webServicesUrls } from "@/src/services/api/urls";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request: Request) {

  const { searchParams } = new URL(request.url);
  const sessionInfo = await getServerSession(authOptions);
  const token = sessionInfo?.user.access_token;
  const PageNumber = searchParams.get("PageNumber");
  const RowsPerPage = searchParams.get("RowsPerPage");
  
  try {
    if (!webServicesUrls.report.all) {
      return NextResponse.json(
        {
          message: "No URL configured for reportes",
          error: true,
        },
        { status: 500 }
      );
    }

    if (!token) {
      return NextResponse.json(
        {
          message: "Token no válido",
          error: true,
        },
        { status: 401 }
      );
    }

    const headers = {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Bearer ${token}`,
    };
    const response = await fetch(
      `${webServicesUrls.report.all}?PageNumber=${PageNumber}&RowsPerPage=${RowsPerPage}`,
      {
        method: "GET",
        headers: headers,
      }
    );
    const data = await response.json();
  
    return NextResponse.json(data);

  } catch (error) {
    console.error("Falló petición", error);
    return NextResponse.json(
      {
        message: "Internal Server error",
        error: true,
      },
      { status: 500 }
    );
  }
}
