<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Invoice {
  id: string;
  name: string;
  ruc: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  status: string;
  created_at: string;
}

const _database = ref<Invoice[]>([]);
let _counter = 1;
const generateId = () => `INV-00${_counter++}`;

const invoiceController = {
  create: async (req: { body: Omit<Invoice, 'id' | 'created_at'> }) => {
    const newInvoice: Invoice = {
      id: generateId(),
      ...req.body,
      created_at: new Date().toISOString().split('T')[0]
    };
    _database.value.push(newInvoice);
    return { status: 201, data: newInvoice };
  },
  findAll: async () => {
    return { status: 200, data: _database.value };
  },
  findById: async (id: string) => {
    const invoice = _database.value.find(item => item.id === id);
    return invoice ? { status: 200, data: invoice } : { status: 404, message: 'No encontrado' };
  },
  update: async (id: string, body: Partial<Invoice>) => {
    const index = _database.value.findIndex(item => item.id === id);
    if (index !== -1) {
      _database.value[index] = { ..._database.value[index], ...body };
      return { status: 200, data: _database.value[index] };
    }
    return { status: 404, message: 'No encontrado' };
  },
  delete: async (id: string) => {
    const initialLength = _database.value.length;
    _database.value = _database.value.filter(item => item.id !== id);
    return _database.value.length < initialLength ? { status: 200, success: true } : { status: 404, success: false };
  }
};

const invoicesList = ref<Invoice[]>([]);
const isModalOpen = ref(false); 
const isEditing = ref(false);
const currentId = ref('');

const form = ref({
  name: '',
  ruc: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  country: '',
  status: 'Paid'
});

const loadInvoices = async () => {
  const res = await invoiceController.findAll();
  invoicesList.value = res.data;
};

const handleSaveInvoice = async () => {
  if (isEditing.value) {
    await invoiceController.update(currentId.value, { ...form.value });
  } else {
    await invoiceController.create({ body: { ...form.value } });
  }
  await loadInvoices();
  isModalOpen.value = false;
  resetForm();
};

const handleEditInvoice = async (id: string) => {
  const res = await invoiceController.findById(id);
  if (res.status === 200 && res.data) {
    const invoice = res.data as Invoice;
    isEditing.value = true;
    currentId.value = invoice.id;
    form.value = {
      name: invoice.name,
      ruc: invoice.ruc,
      email: invoice.email,
      phone: invoice.phone,
      address: invoice.address,
      city: invoice.city,
      country: invoice.country,
      status: invoice.status
    };
    isModalOpen.value = true;
  }
};

const handleDeleteInvoice = async (id: string) => {
  await invoiceController.delete(id);
  await loadInvoices();
};

const resetForm = () => {
  isEditing.value = false;
  currentId.value = '';
  form.value = {
    name: '', ruc: '', email: '', phone: '',
    address: '', city: '', country: '', status: 'Paid'
  };
};

onMounted(async () => {
  if (_database.value.length === 0) {
    await invoiceController.create({ body: { name: 'Isaac', ruc: '9090009', email: 'ixsaxxx@gmail.com', phone: '009089989', address: 'sur', city: 'Quito', country: 'Ecuador', status: 'Paid' } });
  }
  await loadInvoices();
});
</script>

<template>
  <UDashboardPanel id="invoices">
    <template #header>
      <UDashboardNavbar title="Facturas" :ui="{ right: 'gap-3' }">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <span class="text-xs text-emerald-400 font-mono bg-slate-900 px-2 py-1 rounded-md border border-emerald-500/30 shadow-sm">
            
          </span>
          <UButton 
            variant="solid" 
            color="emerald" 
            size="sm"
            class="font-medium shadow-md transition-all hover:scale-105"
            @click="isModalOpen = !isModalOpen; if(!isModalOpen) resetForm();"
          >
            {{ isModalOpen ? 'Ver Tabla CRUD' : 'Agregar Facturas' }}
          </UButton>
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="p-6 space-y-6">
        
        <div v-if="isModalOpen" class="max-w-2xl mx-auto bg-slate-900 p-6 rounded-xl space-y-4 border border-slate-800 shadow-2xl">
          <h3 class="text-lg font-bold text-emerald-400 flex items-center gap-2">
            <span>{{ isEditing ? '📝 Modificar Factura (API: PUT)' : 'Nueva Factura' }}</span>
          </h3>
          
          <div class="grid grid-cols-2 gap-4">
            <div class="flex flex-col gap-1">
              <label class="text-xs font-medium text-slate-300">Nombre de Cliente</label>
              <input v-model="form.name" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1">
              <label class="text-xs font-medium text-slate-300">RUC</label>
              <input v-model="form.ruc" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1">
              <label class="text-xs font-medium text-slate-300">Correo Electrónico</label>
              <input v-model="form.email" type="email" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1">
              <label class="text-xs font-medium text-slate-300">Teléfono</label>
              <input v-model="form.phone" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1 col-span-2">
              <label class="text-xs font-medium text-slate-300">Dirección</label>
              <input v-model="form.address" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1">
              <label class="text-xs font-medium text-slate-300">Ciudad</label>
              <input v-model="form.city" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1">
              <label class="text-xs font-medium text-slate-300">País</label>
              <input v-model="form.country" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition" />
            </div>
            <div class="flex flex-col gap-1 col-span-2">
              <label class="text-xs font-medium text-slate-300">Estado de Factura</label>
              <select v-model="form.status" class="p-2.5 rounded-lg bg-slate-950 text-white border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition">
                <option value="Pagado">Pagado</option>
                <option value="Pendiente">Pendiente</option>
              </select>
            </div>
          </div>

          <div class="flex justify-end space-x-2 pt-4">
            <UButton color="gray" variant="ghost" @click="isModalOpen = false; resetForm();">Cancelar</UButton>
            <UButton color="emerald" class="px-5" @click="handleSaveInvoice">
              {{ isEditing ? 'Actualizar Registro' : 'Guardar Factura' }}
            </UButton>
          </div>
        </div>

        <div v-else class="overflow-hidden bg-slate-900 rounded-xl border border-slate-800 shadow-xl">
          <table class="min-w-full divide-y divide-slate-800 text-left text-sm">
            <thead class="bg-slate-950 text-xs font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th class="p-4">ID</th>
                <th class="p-4">NAME</th>
                <th class="p-4">RUC</th>
                <th class="p-4">EMAIL</th>
                <th class="p-4">PHONE</th>
                <th class="p-4">ADDRESS</th>
                <th class="p-4">CITY</th>
                <th class="p-4">COUNTRY</th>
                <th class="p-4">STATUS</th>
                <th class="p-4">CREATED_AT</th>
                <th class="p-4 text-center">ACCIONES API</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-200">
              <tr v-if="invoicesList.length === 0">
                <td colspan="11" class="p-8 text-center text-slate-500 font-medium">
                  No hay registros. Usa el botón "Agregar Facturas".
                </td>
              </tr>
              <tr v-for="invoice in invoicesList" :key="invoice.id" class="hover:bg-slate-800/50 transition-colors">
                <td class="p-4 text-xs font-bold font-mono text-emerald-400">#{{ invoice.id }}</td>
                <td class="p-4 font-semibold text-white">{{ invoice.name }}</td>
                <td class="p-4 font-mono text-xs text-slate-300">{{ invoice.ruc }}</td>
                <td class="p-4 text-xs text-slate-300">{{ invoice.email }}</td>
                <td class="p-4 text-xs text-slate-300">{{ invoice.phone }}</td>
                <td class="p-4 text-xs text-slate-300 max-w-[120px] truncate">{{ invoice.address }}</td>
                <td class="p-4 text-xs text-slate-300">{{ invoice.city }}</td>
                <td class="p-4 text-xs text-slate-300">{{ invoice.country }}</td>
                <td class="p-4">
                  <span :class="invoice.status === 'Paid' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'" class="text-xs font-bold px-2.5 py-1 rounded-md">
                    {{ invoice.status }}
                  </span>
                </td>
                <td class="p-4 text-xs font-mono text-slate-400">{{ invoice.created_at }}</td>
                <td class="p-4">
                  <div class="flex items-center justify-center gap-2">
                    <UButton 
                      color="amber" 
                      size="xs" 
                      variant="solid" 
                      icon="i-heroicons-pencil-square" 
                      class="font-medium shadow-sm transition-transform hover:scale-105"
                      @click="handleEditInvoice(invoice.id)"
                    >
                      Editar
                    </UButton>
                    <UButton 
                      color="red" 
                      size="xs" 
                      variant="solid" 
                      icon="i-heroicons-trash" 
                      class="font-medium shadow-sm transition-transform hover:scale-105"
                      @click="handleDeleteInvoice(invoice.id)"
                    >
                      Eliminar
                    </UButton>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </template>
  </UDashboardPanel>
</template>