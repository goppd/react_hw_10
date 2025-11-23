import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './styles.module.css'

function CatImage() {
  const [imageUrl, setImageUrl] = useState('')

  const fetchCatImage = async () => {
    try {
      const response = await axios.get(
        'https://api.thecatapi.com/v1/images/search'
      )
      setImageUrl(response.data[0].url)
    } catch (error) {
      console.error('Ошибка при загрузке:', error)
    }
  }

  useEffect(() => {
    const loadImage = async () => {
      await fetchCatImage()
    }
    loadImage()
  }, [])

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Random Cat Image</h1>
      {imageUrl && <img className={styles.image} src={imageUrl} alt="cat" />}
      <button className={styles.btn} onClick={fetchCatImage}>
        Load new cat
      </button>
    </div>
  )
}

export default CatImage
