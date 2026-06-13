import { useState, useEffect, useCallback } from 'react';
import { Loja } from '../@types/loja';
import { LojaServices } from '../services/api';

const INTERVALO_ATUALIZACAO = 5000;

export function useLojas() {
  const [lojas, setLojas] = useState<Loja[]>([]);
  const [loading, setLoading] = useState(true);

  const carregarLojas = useCallback(() => {
    LojaServices.getLojas()
      .then((data) => {
        setLojas(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erro ao carregar lojas:', err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    carregarLojas();
    const intervalo = setInterval(carregarLojas, INTERVALO_ATUALIZACAO);
    return () => clearInterval(intervalo);
  }, [carregarLojas]);

  return { lojas, loading, recarregarLojas: carregarLojas };
}
