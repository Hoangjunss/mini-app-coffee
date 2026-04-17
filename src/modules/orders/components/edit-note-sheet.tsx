import React, { useState } from 'react'
import { Button, Input, Sheet, Text } from 'zmp-ui'

import { Portal } from '@/components/portal'

import { useCart } from '../use-cart'

type Props = {
  open: boolean
  onClose: () => void
  itemId: string
}

export function EditNoteSheet({ open, onClose, itemId }: Props) {
  const { items, actions } = useCart()
  const item = items[itemId]
  const [note, setNote] = useState(item?.note || '')

  function handleUpdateNote() {
    actions.updateNote(itemId, note)
    onClose()
  }

  if (!item) return null

  return (
    <Portal>
      <Sheet
        visible={open}
        onClose={onClose}
        height="auto"
      >
        {/* Custom header inside Sheet */}
        <div className="flex items-center gap-3 p-4 border-b border-divider">
          <img 
            src={item.product.imageUrl}
            alt={item.product.name}
            className="w-10 h-10 rounded-xl object-cover"
          />
          <Text className="font-semibold text-text">{item.product.name}</Text>
        </div>
        <EditNoteContent
          note={note}
          setNote={setNote}
          onClose={onClose}
          onSave={handleUpdateNote}
        />
      </Sheet>
    </Portal>
  )
}

type EditNoteContentProps = {
  note: string
  setNote: (note: string) => void
  onClose: () => void
  onSave: () => void
}

function EditNoteContent({ note, setNote, onClose, onSave }: EditNoteContentProps) {
  return (
    <div className="px-5 pb-5">
      {/* Input */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-text mb-2">
          Ghi chu cho mon an
        </label>
        <Input.TextArea
          placeholder="VD: It duong, khong da, them sua..."
          maxLength={80}
          showCount
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="rounded-xl"
        />
        <Text size="xSmall" className="text-text-subtle mt-2">
          Ghi chu se duoc gui den nha bep
        </Text>
      </div>
      
      {/* Actions */}
      <div className="flex gap-3">
        <Button 
          variant="secondary" 
          type="neutral" 
          onClick={onClose}
          className="flex-1 rounded-xl"
        >
          Huy
        </Button>
        <Button 
          variant="primary" 
          onClick={onSave}
          className="flex-[2] rounded-xl"
        >
          Luu ghi chu
        </Button>
      </div>
    </div>
  )
}