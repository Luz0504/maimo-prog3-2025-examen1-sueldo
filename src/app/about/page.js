'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const hobbies = []

  return (
    <div className='max-w-[1200px] my-8 mx-auto pt-11'>
      <div class='grid'>
        
        <div class='image_container col_6 '>
          <Image
          src={'/hola.png'}
          height={500}
          width={500}
          alt='María Luz Sueldo'
          />
        </div>
        
        <div class='content_container col_6 '>
          <h1 className='flex flex-row'>María Luz Sueldo</h1>
        <p>https://www.linkedin.com/in/mar%C3%ADa-luz-sueldo-61835025a/</p>
        <p>Soy una alumna de 20 años en la carrera de Tecnología Multimedial en Maimonides.
          Mi sueño es poder trabajar de diseñadora de personajes o como freelance diseñando lo que sea!
          Me encanta dibujar y escuchar música.
        </p>
        </div>
      </div>
    </div>
  );
}
