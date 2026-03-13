import type { ReactNode } from 'react';

interface Props {
  title: string;
  extra?: ReactNode;
}

export default function PageHeader({ title, extra }: Props) {
  return (
    <div className="page-top">
      <h2 className="page-title">{title}</h2>
      {extra}
    </div>
  );
}
