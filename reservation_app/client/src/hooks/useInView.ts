import {useState,useEffect,useRef} from 'react';
export const useInView =<T extends Element>(threshold=0.15)=>{
    const ref=useRef<T>(null)
    const [isInView,setIsInView]=useState(false)
    useEffect(()=>{
        if(!ref.current) return 
        const observer=new IntersectionObserver(([entry])=>{
            if(entry.isIntersecting){
                setIsInView(true);
                observer.disconnect();
            }
        },
        {threshold},
    )
    observer.observe(ref.current)
    return ()=>observer.disconnect()
},[threshold])
return{ref,isInView}
}