"use client";

import { createContext } from "react";

/**
 * True inside the 404 document (src/app/NotFoundDocument.tsx). The missing path has no twin in the
 * other language either, so the language switch goes to that language's home page instead.
 */
export const MissingPage = createContext(false);
