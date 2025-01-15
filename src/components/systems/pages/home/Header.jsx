import React, { useEffect } from 'react'
import { API } from '../../../../apis/api';

export const Header = () => {
    const Test = async () => {

        const response = await API.test
        console.log('response', response)
    }

    useEffect(() => {
        Test()
    }, [])

    return (
        <div>
            <div>path</div>
            <div>path</div>
        </div>
    )
}
