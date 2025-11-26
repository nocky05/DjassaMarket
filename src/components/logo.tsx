import React from 'react';
import { Package2 } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2">
    <Package2 className="h-6 w-6 text-primary" />
    <span className="font-bold text-lg">MegaBoutique</span>
  </div>
);

export default Logo;
