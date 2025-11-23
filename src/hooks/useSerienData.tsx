import React, {useEffect, useState} from 'react';
import axios from "axios";
import type ISerie from "../interface/ISerie.ts";

const UseSerienData = (url:string) => {
    const [data, setData] = useState<ISerie[]>([]);

    useEffect(() => {

        axios.get(url)
            .then(res =>{
                setData(res.data);
            })
            .catch(err => {
                console.log("An error occured " + err);
            })
    }, [url]);

    return {data}


}

export default UseSerienData;