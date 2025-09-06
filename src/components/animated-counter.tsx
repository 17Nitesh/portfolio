"use client";

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export const AnimatedCounter = ({ target, className }: { target: number; className?: string; }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    useEffect(() => {
        if (!inView) return;

        let start = 0;
        const end = target;
        if (start === end) return;

        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const step = isDecimal ? 0.1 : 1;
        const totalSteps = end / step;
        const incrementTime = duration / totalSteps;

        const timer = setInterval(() => {
            start += step;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(parseFloat(start.toFixed(isDecimal ? 1 : 0)));
            }
        }, incrementTime > 0 ? incrementTime : 1);

        return () => clearInterval(timer);
    }, [inView, target]);

    return <div ref={ref} className={cn(className)}>{count.toLocaleString(undefined, { minimumFractionDigits: target % 1 !== 0 ? 1 : 0, maximumFractionDigits: target % 1 !== 0 ? 1 : 0})}</div>;
};
