'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links = [['Especialidades','#especialidades'],['Actualidad','#actualidad'],['Recursos','#recursos'],['Nosotros','#nosotros']];
export function Header() { const [open,setOpen]=useState(false); return <header className="site-header"><div className="nav-wrap container"><Link href="/" className="brand"><span className="brand-mark">GP</span><span><b>GESTIÓN PÚBLICA <i>PERÚ</i></b><small>CONOCIMIENTO · INNOVACIÓN · GESTIÓN</small></span></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Abrir menú">{open?<X/>:<Menu/>}</button><nav className={open?'nav-links open':'nav-links'}>{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<Link className="nav-admin" href="/admin">Administrar <ArrowUpRight size={14}/></Link></nav></div></header> }
