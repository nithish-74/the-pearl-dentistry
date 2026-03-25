import React from 'react';

export const Card = ({ className, children, ...props }: any) => (
  <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className || ''}`} {...props}>
    {children}
  </div>
);
export const CardHeader = ({ className, children, ...props }: any) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className || ''}`} {...props}>
    {children}
  </div>
);
export const CardTitle = ({ className, children, ...props }: any) => (
  <h3 className={`font-semibold leading-none tracking-tight ${className || ''}`} {...props}>
    {children}
  </h3>
);
export const CardDescription = ({ className, children, ...props }: any) => (
  <p className={`text-sm text-gray-500 ${className || ''}`} {...props}>
    {children}
  </p>
);
export const CardContent = ({ className, children, ...props }: any) => (
  <div className={`p-6 pt-0 ${className || ''}`} {...props}>
    {children}
  </div>
);
