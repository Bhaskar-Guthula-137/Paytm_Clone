"use server";

import React from 'react'
import { randomUUID } from "crypto";
import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export const createOnRampTransaction = async (amount: number, provider: string) => {
  const session = await getServerSession(authOptions);
  const token = Math.random().toString();
  const userId = session?.user?.id;

  if (!userId) {
    return ({
      message: "User not logged in"
    })
  }

  await prisma.onRampTransaction.create({
    data: {
      userId: Number(userId),
      amount,
      provider,
      status: "Processing",
      token,
      startTime: new Date(),
    }
  })

  return {
    message: "On ramp transaction added",
  }
}
