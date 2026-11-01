"use client";

import React, { useEffect } from "react";

/**
 * On project detail pages we restore the native system cursor and hide
 * the custom glow cursor, so links and buttons behave like normal controls.
 */
export function CursorController() {
  useEffect(() => {
    const body = document.body;
    body.classList.add("project-page");
    return () => {
      body.classList.remove("project-page");
    };
  }, []);

  return null;
}