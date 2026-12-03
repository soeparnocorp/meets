import type { FC } from 'react'
import { cn } from '~/utils/style'

interface DisclaimerProps {
	className?: string
}

export const Disclaimer: FC<DisclaimerProps> = ({ className }) => {
	return (
		<p
			className={cn(
				'text-xs text-zinc-400 dark:text-zinc-500 max-w-prose',
				className
			)}
		>
			Meets is a demo application built using{' '}
			<a className="underline" href="https://readtalk.web.id/">
				READTalk Messenger
			</a>
			. To build your own WebRTC application using Cloudflare Calls, get started
			in the{' '}
			<a
				className="underline"
				href="https://soeparnocorp.web.id"
			>
				SOEPARNO Technology
			</a>
			.
		</p>
	)
}
