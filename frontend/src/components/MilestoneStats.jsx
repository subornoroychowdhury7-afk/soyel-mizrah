import React from 'react';
import { Cake, CalendarHeart, Clock, Music2 } from 'lucide-react';

function getDaysUntilBirthday() {
  const now = new Date();
  const currentYear = now.getFullYear();
  let nextBday = new Date(currentYear, 7, 31); // Aug 31
  if (now > nextBday) {
    nextBday = new Date(currentYear + 1, 7, 31);
  }
  const diff = Math.ceil((nextBday - now) / (1000 * 60 * 60 * 24));
  return diff;
}

function getTotalDaysTogether() {
  const start = new Date('2024-10-28T00:00:00');
  const now = new Date();
  return Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
}

export default function MilestoneStats() {
  const daysUntilBday = getDaysUntilBirthday();
  const totalDays = getTotalDaysTogether();

  const items = [
    {
      icon: <CalendarHeart size={20} />,
      value: 'Oct 28, 2024',
      label: `Our Anniversary (${totalDays} days and counting)`,
    },
    {
      icon: <Cake size={20} />,
      value: 'Aug 31, 2008',
      label: `Mizrah’s Birthday (${daysUntilBday} days to next cake!)`,
    },
    {
      icon: <Clock size={20} />,
      value: '3+ Years',
      label: 'Since the stairs & principal office incident',
    },
    {
      icon: <Music2 size={20} />,
      value: 'Be Intehaan',
      label: 'Atif Aslam • Race 2 — Our forever anthem',
    },
  ];

  return (
    <section className="section" style={{ paddingTop: '1.5rem', paddingBottom: '2.5rem' }}>
      <div className="container">
        <div className="milestone-strip">
          {items.map((item) => (
            <div key={item.value} className="glass-card milestone-card">
              <div className="milestone-icon">{item.icon}</div>
              <div className="milestone-value">{item.value}</div>
              <div className="milestone-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
