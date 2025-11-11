import { useState, useCallback, useMemo, useRef } from 'react';

export const useCounter = (initialValue = 0) => {
    const [count, setCount] = useState(initialValue);
    const countRef = useRef(initialValue);

    const increment = useCallback(() => {
        setCount(prev => prev + 1);
        countRef.current += 1;
    }, []);

    const decrement = useCallback(() => {
        setCount(prev => prev - 1);
        countRef.current -= 1;
    }, []);

    const reset = useCallback(() => {
        setCount(initialValue);
        countRef.current = initialValue;
    }, [initialValue]);

    const isEven = useMemo(() => count % 2 === 0, [count]);

    return { count, increment, decrement, reset, isEven, countRef };
}

// usage: 
// import { useCounter } from '@/hooks/use-counter';
// const { count, increment, decrement, reset, isEven, countRef } = useCounter(10);
// <button onClick={increment}>Increment</button>
// <button onClick={decrement}>Decrement</button>
// <button onClick={reset}>Reset</button>
// <p>Is even: {isEven ? 'Yes' : 'No'}</p>
// <p>Count: {count}</p>
// <p>CountRef: {countRef.current}</p>