// src/components/common/ToastContainer.tsx
import type React from 'react';
import { useLayoutEffect, useState } from 'react';

import type {
	NotificationType,
	ToastEventDetail,
	ToastNotification,
} from '../../types/notifications';
import Toast from './Toast';

function getDefaultDuration(type: NotificationType): number {
	switch (type) {
		case 'loading':
			return 0; // Persistent until explicitly dismissed
		case 'success':
			return 3000;
		case 'error':
			return 5000;
		case 'sync':
			return 4000;
		default:
			return 3000;
	}
}

const ToastContainer: React.FC = () => {
	const [notifications, setNotifications] = useState<ToastNotification[]>([]);

	useLayoutEffect(() => {
		const handleToastEvent = (event: CustomEvent<ToastEventDetail>) => {
			event.preventDefault();
			const { type, message, operationId, duration, data, actions } =
				event.detail;

			if (type === 'dismiss') {
				if (operationId) {
					setNotifications((prev) =>
						prev.filter((n) => n.operationId !== operationId),
					);
				}
				return;
			}

			const notification: ToastNotification = {
				id: operationId || Math.random().toString(36).substring(2),
				operationId,
				type,
				message,
				timestamp: Date.now(),
				duration: duration !== undefined ? duration : getDefaultDuration(type),
				data,
				actions,
			};

			setNotifications((prev) => {
				if (operationId) {
					const existingIndex = prev.findIndex(
						(n) => n.operationId === operationId,
					);
					if (existingIndex >= 0) {
						const updated = [...prev];
						updated[existingIndex] = notification;
						return updated;
					}
				}
				return [...prev, notification];
			});
		};

		document.addEventListener('toast-notification', handleToastEvent);
		return () =>
			document.removeEventListener('toast-notification', handleToastEvent);
	}, []);

	const handleDismiss = (id: string, operationId?: string) => {
		setNotifications((prev) => prev.filter((n) => n.id !== id));
		if (operationId) {
			document.dispatchEvent(
				new CustomEvent('toast-notification', {
					detail: { type: 'dismiss', message: '', operationId },
				}),
			);
		}
	};

	if (notifications.length === 0) return null;

	const pending = notifications.filter(
		(notification) =>
			notification.duration === 0 && notification.actions?.length,
	);
	const transient = notifications.filter(
		(notification) => !pending.includes(notification),
	);
	const visible = [
		...pending.slice(0, transient.length ? 4 : 5),
		...transient.slice(-Math.max(1, 5 - pending.length)),
	];

	return (
		<div className='toast-container'>
			{visible.map((notification) => (
				<Toast
					key={notification.id}
					notification={notification}
					onDismiss={handleDismiss}
				/>
			))}
		</div>
	);
};

export default ToastContainer;
