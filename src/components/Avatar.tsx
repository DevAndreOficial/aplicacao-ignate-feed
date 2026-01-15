import { HTMLAttributes } from 'react';
import styles from './Avatar.module.css';

interface AvatarProps extends HTMLAttributes<HTMLImageElement> {
    hasBorder?: boolean;
    src: string;
    alt?: string;
}

export function Avatar({ hasBorder = true, src, alt }: AvatarProps) {
    return (
        <img 
            className={hasBorder ? styles.avatar : "avatarNoBorder"} 
            src={src}  
            alt={alt} 
        />
    )
}