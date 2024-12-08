import { Box, Button, Container, Typography } from '@mui/material';
import React from 'react';
import ErrorPageIcon from '../../icons/ErrorPageIcon';

export default function ErrorContainer({ error }) {
	const handleReloadPage = () => {
		window.location.href = window.location.origin;
	};
    const apiUrl = import.meta.env.VITE_API_ENV;

	return (
		<Box className="py-[80px]">
			<Container className="flex flex-col items-center mx-auto px-[24px]">
				<Typography variant="h3" sx={{ mb: 2 }}>
					Có gì đó sai sai
				</Typography>

				<Box>
					<Typography sx={{ color: 'text.secondary' }}>Vui lòng thử lại sau!</Typography>
				</Box>

				<Box>
					{apiUrl === 'local' && (
						<Typography sx={{ color: 'text.secondary' }}>{error?.message}</Typography>
					)}
				</Box>

				<Box
					sx={{
						width: 320,
						height: 'auto',
						my: { xs: 5, sm: 10 },
					}}
				>
					<ErrorPageIcon className=" ư h-auto text-primary" />
				</Box>

				<Button size="large" variant="contained" color="inherit" onClick={handleReloadPage}>
					Trở về Trang chủ
				</Button>
			</Container>
		</Box>
	);
}
