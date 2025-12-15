import React, { useEffect, useState } from 'react';

interface PurchaseOrder {
  id: number;
  orderNumber: string;
  supplierName: string;
  status: string;
  currency: string;
  totalAmount: number;
  createdAt: string;
}

const API_URL = import.meta.env.VITE_API_URL;

const CrudPurchaseOrders: React.FC = () => {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [nuevoOrderNumber, setNuevoOrderNumber] = useState('');
  const [nuevoSupplierName, setNuevoSupplierName] = useState('');
  const [nuevoStatus, setNuevoStatus] = useState('');
  const [nuevoCurrency, setNuevoCurrency] = useState('');
  const [nuevoTotalAmount, setNuevoTotalAmount] = useState('');
  const [editId, setEditId] = useState<number | null>(null);

  // Cargar órdenes al iniciar
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(setOrders);
  }, []);

  // Crear o actualizar orden
  const agregarOActualizarOrden = async () => {
    if (!nuevoOrderNumber || !nuevoSupplierName || !nuevoStatus || !nuevoCurrency || !nuevoTotalAmount) return;
    if (editId === null) {
      // Crear
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNumber: nuevoOrderNumber,
          supplierName: nuevoSupplierName,
          status: nuevoStatus,
          currency: nuevoCurrency,
          totalAmount: parseFloat(nuevoTotalAmount),
          createdAt: new Date().toISOString()
        })
      });
      const order = await res.json();
      setOrders([...orders, order]);
    } else {
      // Actualizar
      const res = await fetch(`${API_URL}/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNumber: nuevoOrderNumber,
          supplierName: nuevoSupplierName,
          status: nuevoStatus,
          currency: nuevoCurrency,
          totalAmount: parseFloat(nuevoTotalAmount),
          createdAt: orders.find(o => o.id === editId)?.createdAt || new Date().toISOString()
        })
      });
      const updated = await res.json();
      setOrders(orders.map(o => o.id === editId ? updated : o));
      setEditId(null);
    }
    setNuevoOrderNumber('');
    setNuevoSupplierName('');
    setNuevoStatus('');
    setNuevoCurrency('');
    setNuevoTotalAmount('');
  };

  // Editar orden
  const editarOrden = (order: PurchaseOrder) => {
    setEditId(order.id);
    setNuevoOrderNumber(order.orderNumber);
    setNuevoSupplierName(order.supplierName);
    setNuevoStatus(order.status);
    setNuevoCurrency(order.currency);
    setNuevoTotalAmount(order.totalAmount.toString());
  };

  // Cancelar edición
  const cancelarEdicion = () => {
    setEditId(null);
    setNuevoOrderNumber('');
    setNuevoSupplierName('');
    setNuevoStatus('');
    setNuevoCurrency('');
    setNuevoTotalAmount('');
  };

  // Eliminar orden
  const eliminarOrden = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setOrders(orders.filter(o => o.id !== id));
  };

  return (
    <div className="crud-container">
      <h2 className="crud-title">Órdenes de Compra</h2>
      <div className="crud-form">
        <input className="crud-input" value={nuevoOrderNumber} onChange={e => setNuevoOrderNumber(e.target.value)} placeholder="Número de Orden" />
        <input className="crud-input" value={nuevoSupplierName} onChange={e => setNuevoSupplierName(e.target.value)} placeholder="Proveedor" />
        <input className="crud-input" value={nuevoStatus} onChange={e => setNuevoStatus(e.target.value)} placeholder="Estado" />
        <input className="crud-input" value={nuevoCurrency} onChange={e => setNuevoCurrency(e.target.value)} placeholder="Moneda" />
        <input className="crud-input" value={nuevoTotalAmount} onChange={e => setNuevoTotalAmount(e.target.value)} placeholder="Total" type="number" />
        <button className="crud-btn primary" onClick={agregarOActualizarOrden}>{editId === null ? 'Agregar Orden' : 'Actualizar Orden'}</button>
        {editId !== null && (
          <button className="crud-btn danger" style={{marginLeft:8}} onClick={cancelarEdicion}>Cancelar</button>
        )}
      </div>
      <div className="crud-table-container">
        <table className="crud-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Número</th>
              <th>Proveedor</th>
              <th>Estado</th>
              <th>Moneda</th>
              <th>Total</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.orderNumber}</td>
                <td>{o.supplierName}</td>
                <td>{o.status}</td>
                <td>{o.currency}</td>
                <td>{o.totalAmount}</td>
                <td>{o.createdAt}</td>
                <td style={{display:'flex',gap:4,justifyContent:'center'}}>
                  <button className="crud-btn primary" style={{padding:'0.3rem 0.7rem',fontSize:'0.95rem'}} onClick={() => editarOrden(o)}>Editar</button>
                  <button className="crud-btn danger" style={{padding:'0.3rem 0.7rem',fontSize:'0.95rem'}} onClick={() => eliminarOrden(o.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CrudPurchaseOrders;
