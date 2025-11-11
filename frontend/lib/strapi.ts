
import qs from 'qs'

export const STRAPI_BASE_URL = process.env.STRAPI_BASE_URL || 'http://localhost:1337';

const QUERY_HOME_PAGE = {

populate: {
    sections: {
        on:{
            "layout.hero-section": {
                populate: {
                    image: { 
                        fields: ["url", "alternativeText"]
                        },
                    link: {
                        populate: true
                    }
                }
            }
        }
    }
}

}

export async function getHomePage() // Funcion que me devuelve la informacion de home page
{
    'use cache'; // Next.js 16 

    const query = qs.stringify(QUERY_HOME_PAGE)
    const response = await getStrapiData(`/api/home-page?${query}`)
    return response?.data
}

export async function getStrapiData(url: string) 
{
    try
    {
    
        const response = await fetch(`${STRAPI_BASE_URL}${url}`);

            if (!response.ok) 
            {
            throw new Error (`HTTP error! status: ${response.status}`);
            }
    
        const data = await response.json();
        return data;

    }
    
    catch (error) 
    {
        console.error('Error fetching data from Strapi:', error)
        return null;
    }
}

// Servicio para registrar un usuario
export async function registerUserServices (userData:object){

    const url = `${STRAPI_BASE_URL}/api/auth/local/register`;

    try
    {
        const response = await fetch (url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        })
    

    const data = await response.json();
    console.log('User registered successfully:', data);
    return data;

    }

    catch (error)
    {
        console.error('Error registering user:', error);
        throw error;
    }
}

// Servicio para loguear un usuario
export async function loginUserServices (userData:object){

    const url = `${STRAPI_BASE_URL}/api/auth/local`;

    try
    {
        const response = await fetch (url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        })
    

    const data = await response.json();
    console.log('User logged successfully:', data);
    return data;

    }

    catch (error)
    {
        console.error('Error login user:', error);
        throw error;
    }
}