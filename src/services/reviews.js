import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp
} from 'firebase/firestore'
import { db } from '../lib/firebase.js'

/** Coleção das avaliações dos hóspedes no Firestore. */
export const REVIEWS_COLLECTION = 'avaliacoes'

/** Nº de comentários exibidos por página (inicial e no "Ver mais"). */
export const REVIEWS_PAGE_SIZE = 5

/** Limite de caracteres do comentário (alinhado ao maxLength do formulário). */
export const REVIEW_COMMENT_MAX = 250

const starsOf = (row) => Number(row.estrelas) || 0

const timeOf = (value) => {
  if (!value) return 0
  if (typeof value.toDate === 'function') return value.toDate().getTime()
  if (value instanceof Date) return value.getTime()
  if (typeof value === 'number') return value
  return 0
}

/**
 * Ordena da maior para a menor nota e, no empate, pela avaliação mais recente.
 * A ordenação é global (sobre toda a coleção), garantindo que "Ver mais"
 * siga sempre de 5★ para 1★.
 */
const sortReviews = (rows) =>
  [...rows].sort((a, b) => {
    const starDiff = starsOf(b) - starsOf(a)
    if (starDiff !== 0) return starDiff
    return timeOf(b.createdAt) - timeOf(a.createdAt)
  })

/**
 * Carrega todas as avaliações (a coleção é pequena) já ordenadas:
 * da maior nota para a menor. A paginação ("Ver mais") é feita no cliente.
 * @returns {Promise<Array<{id: string, nome: string, estrelas: number, comentario: string}>>}
 */
export async function fetchReviews() {
  const q = query(collection(db, REVIEWS_COLLECTION), orderBy('estrelas', 'desc'))
  const snap = await getDocs(q)
  return sortReviews(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
}

/**
 * Calcula total e média das estrelas a partir das avaliações carregadas.
 * @param {Array} rows
 * @returns {{count: number, average: number}}
 */
export function summarizeReviews(rows = []) {
  const count = rows.length
  if (!count) return { count: 0, average: 0 }
  const total = rows.reduce((acc, row) => acc + starsOf(row), 0)
  return { count, average: total / count }
}

/**
 * Envia uma nova avaliação do hóspede para o Firestore.
 * @param {{nome: string, estrelas: number, comentario?: string}} data
 */
export async function submitReview({ nome, estrelas, comentario = '' }) {
  const payload = {
    nome: nome.trim(),
    estrelas: Math.min(5, Math.max(1, Math.round(Number(estrelas) || 0))),
    comentario: comentario.trim().slice(0, REVIEW_COMMENT_MAX),
    createdAt: serverTimestamp()
  }
  const ref = await addDoc(collection(db, REVIEWS_COLLECTION), payload)
  return { id: ref.id, ...payload }
}
