export type OrderStatus = 'Pendente' | 'Enviado' | 'Cancelado'

export interface Order {
  id: number
  customerName: string
  totalValue: number
  status: OrderStatus
}
