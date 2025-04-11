// import PropTypes from 'prop-types'
// import { Navigate } from 'react-router-dom'
// import { useGetProfileQuery } from '../../../../network/api/authen'

// export const PrivateRoute = ({ children }) => {
//   const { data, isLoading } = useGetProfileQuery()

//   if (isLoading) return null

//   const isAuthenticated = Boolean(data?.email)

//   return isAuthenticated ? children : <Navigate to="/login" replace />
// }

// PrivateRoute.propTypes = {
//   children: PropTypes.node.isRequired,
// }
