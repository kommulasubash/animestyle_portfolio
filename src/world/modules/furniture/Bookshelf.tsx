'use client'


import { woodPanelingMat, shelfMat } from '../materials'
import { Instances, Instance } from '@react-three/drei'
import { useMemo } from 'react'

interface BookshelfProps {
  position: [number, number, number]
  rotation?: [number, number, number]
}

const BOOK_COLORS = [
  '#7B3A2A', '#4A6741', '#2A4A6B', '#6B5A2A',
  '#6B2A4A', '#5A5A5A', '#8B7355',
]

/** Dark mahogany bookshelf unit with optimized instanced books */
export function Bookshelf({ position, rotation = [0, 0, 0] }: BookshelfProps) {
  // Pre-generate book properties to keep renders stable
  const books = useMemo(() => {
    const items = []
    for (let shelf = 0; shelf < 5; shelf++) {
      for (let b = 0; b < 7; b++) {
        items.push({
          position: [-1.5 + b * 0.45, -2 + shelf * 1.35, 0.55] as [number, number, number],
          scale: [0.38, 1.0 + Math.random() * 0.4, 0.28] as [number, number, number],
          color: BOOK_COLORS[Math.floor(Math.random() * BOOK_COLORS.length)],
        })
      }
    }
    return items
  }, [])

  return (
    <group position={position} rotation={rotation}>
      {/* Back panel */}
      <mesh material={woodPanelingMat} castShadow>
        <boxGeometry args={[3.5, 5.5, 0.1]} />
      </mesh>
      
      {/* Sides */}
      <mesh position={[-1.8, 0, 0.3]} material={shelfMat} castShadow>
        <boxGeometry args={[0.1, 5.5, 0.7]} />
      </mesh>
      <mesh position={[1.8, 0, 0.3]} material={shelfMat} castShadow>
        <boxGeometry args={[0.1, 5.5, 0.7]} />
      </mesh>
      
      {/* Shelves */}
      {[-2, -0.7, 0.6, 1.9, 3.2].map((y, i) => (
        <mesh key={i} position={[0, y - 0.5, 0.3]} material={shelfMat} castShadow>
          <boxGeometry args={[3.5, 0.08, 0.65]} />
        </mesh>
      ))}

      {/* Instanced Book Spines (1 Draw Call!) */}
      <Instances castShadow limit={35}>
        <boxGeometry />
        <meshToonMaterial />
        {books.map((book, i) => (
          <Instance
            key={i}
            position={book.position}
            scale={book.scale}
            color={book.color}
          />
        ))}
      </Instances>

      {/* Top molding */}
      <mesh position={[0, 2.85, 0.3]} material={woodPanelingMat} castShadow>
        <boxGeometry args={[3.7, 0.2, 0.75]} />
      </mesh>
    </group>
  )
}
