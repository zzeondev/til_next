"use client";
import styles from "@/components/DeleteBt.module.css";
import { deleteAction } from "@/actions/deleteActions";
import { GoodDataType } from "@/types/types";
import { useActionState, useEffect, useRef } from "react";

const DeleteBt = ({ id }: { id: number }) => {
  const [state, formAction, isPending] = useActionState(deleteAction, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state && !state.status) {
      alert(state.message);
    }
  }, [state]);

  return (
    <>
      <form action={formAction} className={styles.container} ref={formRef}>
        <input type="hidden" name="goodId" value={id} readOnly hidden />
        {isPending ? (
          <div className={styles.delete_btn}>Deleteing...</div>
        ) : (
          <div
            className={styles.delete_btn}
            onClick={() => formRef.current?.requestSubmit()}
          >
            Delete
          </div>
        )}
      </form>
    </>
  );
};

export default DeleteBt;
