import { api } from '../baseApi';


const AppConfig = {
	apiBase:  import.meta.env.VITE_API_URL,
};

export const checkoutAPI = api.injectEndpoints({
	endpoints: (builder) => ({
		getTest: builder.query({
			query: (params) => ({
				url: `${AppConfig.apiBase}auth/test`,
				method: 'GET',
				params,
			}),
		})
	}),
	overrideExisting: false,
});

export const {
	useGetTestQuery,

} = checkoutAPI;
