import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
export const Reveal=({children,className='',delay=0})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay}}>{children}</motion.div>
export function PageHero({eyebrow,title,accent,text,image}){return <section className="page-hero shell"><Reveal><div className="eyebrow"><span/>{eyebrow}</div><h1>{title}<br/><em>{accent}</em></h1><p>{text}</p></Reveal><Reveal className="page-hero-img" delay={.1}><img src={image} alt={title}/></Reveal></section>}
export function CTA(){return <section className="page-cta"><div className="shell"><div><span>LET'S TALK BUSINESS</span><h2>Have a requirement?<br/><i>Let’s source it.</i></h2></div><Link className="button" to="/contact">Start an enquiry <ArrowUpRight/></Link></div></section>}
