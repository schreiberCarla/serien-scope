import React from 'react';
import type ISerie from "../interface/ISerie.ts";
import { Grid } from "@mui/material";
import SerienCard from "./SerienCard.tsx";

interface ISerienübersicht {
    data : ISerie[]
}

function Serienübersicht({data}: ISerienübersicht) {
    return (
        <Grid container justifyContent="space-between" alignItems="stretch">
            {data.map((item, index) => (
                <SerienCard key={index} data={item}/>
            ))}
        </Grid>

    );
}

export default Serienübersicht;