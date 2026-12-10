import { useEffect, useState, useRef } from "react";

export function useContagemProgressiva (
    end: number,
    duration: number = 2000,
    start: number = 0
) {
    const [contagem, setContagem] = useState(start)
    const [isActive, setIsActive] =  useState(false)
    const ref = useRef<HTMLSpanElement>(null)

    useEffect(() => {
    const observer = new IntersectionObserver(
        ([entrada]) => {
            if (entrada.isIntersecting) {
                setIsActive(true)
                observer.unobserve(entrada.target)
            }
        },

        {threshold: 0.5}
    )
}


)}