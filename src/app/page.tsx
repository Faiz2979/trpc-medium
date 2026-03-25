"use client";

import { trpc } from "@/client/trpc";

export default function Home() {
    const { data, isLoading } = trpc.helloWorld.hello.useQuery();

    if (isLoading) return <div>Loading...</div>;

    return <div>{data}</div>;
}