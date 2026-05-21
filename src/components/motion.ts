import type {
	ComponentPropsWithoutRef,
	ForwardRefExoticComponent,
	RefAttributes,
} from 'react'
import { motion, type MotionProps } from 'framer-motion'

export type MotionDivProps = ComponentPropsWithoutRef<'div'> & MotionProps

export const MotionDiv = motion.div as ForwardRefExoticComponent<
	MotionDivProps & RefAttributes<HTMLDivElement>
>
