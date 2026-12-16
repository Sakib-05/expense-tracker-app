"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "cn";

function Avatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar"
      className={cn("relative flex size-8 shrink-0 overflow-hidden rounded-full", className)}
      {...props}
    />
  );
}

function AvatarImage({
  alt,
  className,
  onError,
  onLoad,
  ...props
}: React.ComponentProps<typeof Image>) {
  return (
    <Image
      data-slot="avatar-image"
      alt={alt}
      className={cn("absolute inset-0 size-full object-cover", className)}
      fill
      sizes="32px"
      unoptimized
      onError={(event) => {
        onError?.(event);
        event.currentTarget.style.visibility = "hidden";
      }}
      onLoad={(event) => {
        onLoad?.(event);
        event.currentTarget.style.visibility = "visible";
      }}
      {...props}
    />
  );
}

function AvatarFallback({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-fallback"
      className={cn("flex size-full items-center justify-center rounded-full bg-muted", className)}
      {...props}
    />
  );
}

export { Avatar, AvatarFallback, AvatarImage };
