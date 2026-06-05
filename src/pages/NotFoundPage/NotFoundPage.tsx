import { useNavigate } from 'react-router';
import { Button } from '@shared/ui';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
      <div className="text-6xl mb-6">🤷</div>
      <h1 className="text-xl font-extrabold text-ink mb-2">Страница не найдена</h1>
      <p className="text-sm text-ash mb-8">Вернитесь в каталог</p>
      <div className="w-full max-w-[280px]">
        <Button onClick={() => navigate('/catalog', { replace: true })}>
          В каталог
        </Button>
      </div>
    </div>
  );
}
