import React from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const ease = [0.23, 1, 0.32, 1] as const;

const applications = [
{
  name: 'Architecture & Design',
  detail: 'Functional, context-driven buildings — from concept and landscape design to preliminary models and working drawings.'
},
{
  name: 'Master Planning & Strategy',
  detail: 'Urban designs, master plans and transport, land and resource strategies that frame sustainable growth for cities and estates.'
},
{
  name: 'Project Management & Turnkey Solutions',
  detail: 'Full EPCM delivery — design management, quantity surveying, HSE and construction supervision from groundbreak to handover.'
},
{
  name: 'Smart Cities & Technology Infrastructure',
  detail: 'Building and integrating IT systems that turn utilities, mobility and governance into connected, resilient smart cities.'
}];


export function ApplicationsSection() {
  return (
    <section
      id="applications"
      className="relative w-full px-6 pb-40 pt-24 sm:pt-32"
      aria-labelledby="applications-heading">
      
      <div className="mx-auto max-w-5xl">
        <p className="font-['Poppins'] text-[11px] uppercase tracking-nav text-muted">
         Engineers, planners, designers & strategists 
        </p>

        <h2
          id="applications-heading"
          className="mt-8 max-w-2xl font-['Poppins'] text-[28px] font-light leading-[1.3] text-ink sm:text-[38px]">
          
          Where the work usually starts.
        </h2>

        <ul className="mt-16 border-t border-hairline">
          {applications.map((application, i) =>
          <motion.li
            key={application.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.28, delay: i * 0.04, ease }}
            className="border-b border-hairline">
            
              <a
              href="#applications"
              className="group flex items-baseline gap-6 py-7 transition-colors duration-200 ease-out hover:text-ink sm:gap-12">
              
                <span className="font-['Poppins'] text-[11px] tracking-nav text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-['Poppins'] text-lg font-normal text-ink sm:text-xl">
                  {application.name}
                </span>
                <span className="hidden max-w-sm flex-1 font-['Poppins'] text-sm font-light text-muted md:block">
                  {application.detail}
                </span>
                <ArrowUpRightIcon
                aria-hidden="true"
                className="h-4 w-4 shrink-0 self-center text-muted transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              
              </a>
            </motion.li>
          )}
        </ul>

        <footer className="mt-28 flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-['Poppins'] text-[11px] uppercase tracking-nav text-muted">
            Urban Nexus. All rights reserved. 2026
          </span>
          <span className="font-['Poppins'] text-[11px] uppercase tracking-nav text-muted/70">
            hello@urbannexus.com
          </span>
        </footer>
      </div>
    </section>);

}