'use client'

import Link from 'next/link';
import type { LinkProps } from 'next/link';
import { type PropsWithChildren } from 'react';

type CustomLinkProps<T extends string> = PropsWithChildren<LinkProps<T>>;

const CustomLink = <T extends string>({ href, children, ...props }: CustomLinkProps<T>) => {
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
};

export default CustomLink;
