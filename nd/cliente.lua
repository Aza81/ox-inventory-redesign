local HOMBRE, MUJER = `mp_m_freemode_01`, `mp_f_freemode_01`

local PRENDAS = {
    gorro = { prop = 0, anim = { 'missheist_agency2ahelmet', 'take_off_helmet_stand', 1100 } },
    gafas = { prop = 1, anim = { 'clothingspecs', 'take_off', 1200 } },
    orejas = { prop = 2, anim = { 'mp_cp_stolen_tut', 'b_think', 900 } },
    reloj = { prop = 6, anim = { 'nmt_3_rcm-10', 'cs_nigel_dual-10', 1200 } },
    mascara = { piezas = { [1] = { 0, 0 } }, anim = { 'mp_masks@standard_car@ds@', 'put_on_mask', 800 } },
    camiseta = { piezas = { [3] = { 15, 15 }, [8] = { 15, 15 }, [11] = { 15, 15 } }, anim = { 'clothingtie', 'try_tie_negative_a', 1200 } },
    chaleco = { piezas = { [9] = { 0, 0 } }, anim = { 'clothingtie', 'try_tie_negative_a', 1200 } },
    mochila = { piezas = { [5] = { 0, 0 } }, anim = { 'anim@heists@ornate_bank@grab_cash', 'intro', 1200 } },
    pantalon = { piezas = { [4] = { 61, 15 } }, anim = { 're@construction', 'out_of_breath', 1300 } },
    zapatos = { piezas = { [6] = { 34, 35 } }, anim = { 'random@domestic', 'pickup_low', 1200 } }
}

local guardado = {}
local modelo = 0
local estadoESX = {}

local function limpiar()
    local actual = GetEntityModel(PlayerPedId())
    if actual ~= modelo then
        modelo = actual
        guardado = {}
    end
    return actual
end

local function puestas(ped)
    local m = limpiar()
    local lista = {}
    for id, p in pairs(PRENDAS) do
        if p.prop then
            lista[id] = GetPedPropIndex(ped, p.prop) ~= -1
        else
            local algo = false
            for pieza, vacio in pairs(p.piezas) do
                if GetPedDrawableVariation(ped, pieza) ~= vacio[m == MUJER and 2 or 1] then algo = true end
            end
            lista[id] = algo
        end
    end
    return lista
end

local function animar(anim)
    local dic, nombre, ms = anim[1], anim[2], anim[3]
    if cache.vehicle or not DoesAnimDictExist(dic) then return end
    RequestAnimDict(dic)
    local limite = GetGameTimer() + 1500
    while not HasAnimDictLoaded(dic) and GetGameTimer() < limite do Wait(10) end
    if not HasAnimDictLoaded(dic) then return end
    TaskPlayAnim(PlayerPedId(), dic, nombre, 4.0, 4.0, ms, 51, 0.0, false, false, false)
    RemoveAnimDict(dic)
    Wait(math.floor(ms * 0.6))
end

local function cambiar(id)
    local p = PRENDAS[id]
    local ped = PlayerPedId()
    local m = limpiar()
    if not p or IsPedDeadOrDying(ped, true) or (m ~= HOMBRE and m ~= MUJER) then return end
    local lleva = puestas(ped)[id]
    if not lleva and not guardado[id] then return end
    animar(p.anim)
    ped = PlayerPedId()
    if lleva then
        if p.prop then
            guardado[id] = { GetPedPropIndex(ped, p.prop), GetPedPropTextureIndex(ped, p.prop) }
            ClearPedProp(ped, p.prop)
        else
            local antes = {}
            for pieza, vacio in pairs(p.piezas) do
                antes[pieza] = { GetPedDrawableVariation(ped, pieza), GetPedTextureVariation(ped, pieza), GetPedPaletteVariation(ped, pieza) }
                SetPedComponentVariation(ped, pieza, vacio[m == MUJER and 2 or 1], 0, 0)
            end
            guardado[id] = antes
        end
    else
        local antes = guardado[id]
        guardado[id] = nil
        if p.prop then
            SetPedPropIndex(ped, p.prop, antes[1], antes[2], true)
        else
            for pieza, v in pairs(antes) do SetPedComponentVariation(ped, pieza, v[1], v[2], v[3]) end
        end
    end
end

RegisterNUICallback('nd:ficha', function(_, cb)
    local ped = PlayerPedId()
    local m = GetEntityModel(ped)
    cb({
        ropa = NDConfig.Ropa and (m == HOMBRE or m == MUJER),
        categorias = NDConfig.Categorias,
        rarezas = NDConfig.Rarezas,
        puestas = puestas(ped)
    })
end)

RegisterNUICallback('nd:ropa', function(id, cb)
    if NDConfig.Ropa and LocalPlayer.state.invOpen then cambiar(id) end
    cb(puestas(PlayerPedId()))
end)

RegisterNUICallback('nd:escribir', function(si, cb)
    if LocalPlayer.state.invOpen then SetNuiFocusKeepInput(not si) end
    cb(1)
end)

local QBCore
if GetResourceState('qbx_core') ~= 'started' and GetResourceState('qb-core') == 'started' then
    pcall(function() QBCore = exports['qb-core']:GetCoreObject() end)
end

local function necesidades()
    local estado = LocalPlayer.state
    if type(estado.hunger) == 'number' then return estado.hunger, estado.thirst end
    if QBCore then
        local datos = QBCore.Functions.GetPlayerData()
        local meta = datos and datos.metadata or {}
        return meta.hunger, meta.thirst
    end
    if GetResourceState('esx_status') == 'started' then
        for _, nombre in ipairs({ 'hunger', 'thirst' }) do
            TriggerEvent('esx_status:getStatus', nombre, function(s)
                if s then estadoESX[nombre] = s.getPercent and s.getPercent() or (s.val or 0) / 10000 end
            end)
        end
        return estadoESX.hunger, estadoESX.thirst
    end
end

RegisterNUICallback('nd:estado', function(_, cb)
    local ped = PlayerPedId()
    local hambre, sed = necesidades()
    local tope = math.max(1, GetEntityMaxHealth(ped) - 100)
    cb({
        vida = math.max(0, math.min(100, (GetEntityHealth(ped) - 100) / tope * 100)),
        chaleco = GetPedArmour(ped),
        comida = hambre,
        agua = sed
    })
end)
