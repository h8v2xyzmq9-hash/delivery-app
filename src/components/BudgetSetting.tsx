'use client';

import { type FormEvent, useState } from 'react';
import { useHydrated } from '@/hooks/useHydrated';
import { formatWon } from '@/lib/price';
import { useBudgetStore } from '@/store/budgetStore';
import styles from './BudgetSetting.module.css';

export default function BudgetSetting() {
  const hydrated = useHydrated();
  const { budget, setBudget, clearBudget } = useBudgetStore();

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const startEdit = () => {
    setValue(budget ? String(budget) : '');
    setError('');
    setEditing(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // form의 기본 동작(페이지 새로고침)을 막습니다.
    const amount = Number(value);

    if (!Number.isInteger(amount) || amount < 1000) {
      setError('1,000원 이상의 금액을 숫자로 입력해 주세요.');
      return;
    }

    setBudget(amount);
    setEditing(false);
  };

  if (!hydrated) {
    return <div className={styles.placeholder} aria-hidden="true" />;
  }

  if (editing) {
    return (
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label htmlFor="budget-input" className={styles.label}>
          1회 주문 예산
        </label>
        <div className={styles.row}>
          <input
            id="budget-input"
            className={styles.input}
            type="number"
            inputMode="numeric"
            min={1000}
            step={1000}
            placeholder="예: 15000"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'budget-error' : undefined}
            autoFocus
          />
          <button type="submit" className={styles.save}>
            저장
          </button>
          <button type="button" className={styles.cancel} onClick={() => setEditing(false)}>
            취소
          </button>
        </div>
        {error && (
          <p id="budget-error" className={styles.error} role="alert">
            {error}
          </p>
        )}
      </form>
    );
  }

  return (
    <div className={styles.view}>
      <button type="button" className={styles.pill} onClick={startEdit}>
        {budget ? `예산 ${formatWon(budget)} · 변경` : '+ 예산 설정하기'}
      </button>
      {budget !== null && (
        <button type="button" className={styles.clear} onClick={clearBudget}>
          예산 해제
        </button>
      )}
    </div>
  );
}
