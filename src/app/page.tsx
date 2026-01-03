"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import UserList from "@/components/UserList";
import LetterMenu from "@/components/LetterMenu";
import { User } from "@/types/User";
import { fetchUsers, MAX_LIMIT } from "@/lib/userService";

export default function Home() {
  const [letter, setLetter] = useState<string | undefined>(undefined);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [users, setUsers] = useState<User[]>([]);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  const load = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const fetchedUsers = await fetchUsers(offset, MAX_LIMIT, letter);
      setUsers((prev) => [...prev, ...fetchedUsers]);
      setOffset((prev) => prev + fetchedUsers.length);
      if (fetchedUsers.length < MAX_LIMIT){
        setHasMore(false);
      } 
      else {
        setHasMore(true);
      }
      console.log(hasMore);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  }, [offset, letter, loading]);

  const handleLetterSelect = (letter?: string) => {
    setUsers([]);
    setOffset(0);
    setHasMore(true);
    setLetter(letter);
  }

  // useEffect(() => {
  //   load();
  // }, [letter]);

  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
        }
      },
      { rootMargin: "100px" } // preload before reaching bottom
    );

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [load]);

  return (
    <div className="h-dvh bg-gray-50 p-4">
      <div className="mx-auto max-w-2xl h-full">
        <div className="flex flex-col gap-2 h-full">

          {/* Letter menu */}
          <div className="shrink-0">
            <LetterMenu
              selectedLetter={letter}
              onSelect={handleLetterSelect}
            />
          </div>

          {/* User table */}
          <div className="flex-1 overflow-hidden">
            <UserList users={users} hasMore={hasMore} loading={loading} loaderRef={loaderRef} />
          </div>

        </div>
      </div>
    </div>
  );

}
