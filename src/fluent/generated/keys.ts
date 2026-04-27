import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '2144a3b0c3e88310d5ceb11ed4013119': {
                        table: 'sys_scope_privilege'
                        id: '2144a3b0c3e88310d5ceb11ed4013119'
                    }
                    '2544a3f0c3e88310d5ceb11ed4013146': {
                        table: 'sys_scope_privilege'
                        id: '2544a3f0c3e88310d5ceb11ed4013146'
                    }
                    '2944a3f0c3e88310d5ceb11ed4013110': {
                        table: 'sys_scope_privilege'
                        id: '2944a3f0c3e88310d5ceb11ed4013110'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'd9e369b9749f43e59cf3eeb8a7af7bb2'
                    }
                    calc_change_carbon: {
                        table: 'sys_script'
                        id: '2f7be29a9bc04646901505c457386b11'
                    }
                    e544a3f0c3e88310d5ceb11ed401314b: {
                        table: 'sys_scope_privilege'
                        id: 'e544a3f0c3e88310d5ceb11ed401314b'
                    }
                    generate_ai_insight: {
                        table: 'sys_script'
                        id: '6d75e10a01de4452a8a2fc9eb10662b9'
                    }
                    GreenOpsCalculator: {
                        table: 'sys_script_include'
                        id: '3c66542e19ba41b7bc71c80444bbb5aa'
                    }
                    log_change_carbon: {
                        table: 'sys_script'
                        id: '48b6a9ca91b1438c87c4b5baa032d45e'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e881df71b51f428082bbd7d4d698f0da'
                    }
                    'src_server_business-rules_calc-change-carbon_js': {
                        table: 'sys_module'
                        id: '7f727c14279b4b8fb171e9ff5ba86ba8'
                    }
                    'src_server_business-rules_generate-ai-insight_js': {
                        table: 'sys_module'
                        id: '463a45b9dcb34af3a1b41b9ecb179b3e'
                    }
                    'src_server_business-rules_log-change-carbon_js': {
                        table: 'sys_module'
                        id: '3d5eace91a93469284e2ed58dd9401e0'
                    }
                    'src_server_script-includes_greenops-calculator_js': {
                        table: 'sys_module'
                        id: '3292f2f7646747698c1c40161c9614ac'
                    }
                    summary_threshold_prop: {
                        table: 'sys_properties'
                        id: 'acbb8fe05a04458486c373d023148cfc'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '07ae95c3990742db9f83b0ccd8b14f07'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ab0d576ab544975a40e8450435998ca'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'recommendation_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0e133769af764ecf80780dd5b4e35b69'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'is_manual'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12e050e128864f0ab50e354edc336186'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'net_carbon_kg'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '15ea20f000374ecdb42d479cbbdceaca'
                        key: {
                            name: 'incident'
                            element: 'u_green_summary'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '175c54e9afc44e14876064ef5fa95297'
                        key: {
                            name: 'change_request'
                            element: 'u_carbon_impact_kg'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1b2f451cf00b4668aad870f750b3153a'
                        key: {
                            name: 'incident'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1bb9bd6af482449eb63a8ea415410810'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                            value: 'deferred_change'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1daafe46ca0a438c8afd152b9c5f1a9a'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2175a1c9903b42b88695d9eabe070734'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                            value: 'travel_avoided'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21c6bd0f4477450c93cf76449e23d96c'
                        key: {
                            name: 'incident'
                            element: 'u_carbon_impact_kg'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '25ce34a6064049cab600509be01ec928'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                            value: 'deferred_change'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '29083daabfd84f4ba16840ad7f0b40da'
                        key: {
                            name: 'x_1119239_greenops.admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b86e1ca80ac44a0b7c0ad2c1ad416b2'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'log_month'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '2bfd019f36224b33a8801b298579560a'
                        key: {
                            name: 'x_1119239_greenops/main'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dbfcdd963744b75b40b9eb94a67f782'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2e12a4d6c46c4c4d8c6ab961eff20f89'
                        key: {
                            name: 'change_request'
                            element: 'u_green_processed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3338a1069a8b4842b3949a125712c18a'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'carbon_spent_kg'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '338607181d6743b99ff2c992bffb4ee8'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'summary_mode'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '3552255528484423aa3f9d1cd0a8bca3'
                        key: {
                            endpoint: 'x_1119239_greenops_it_carbon_hq.do'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '389892f82a5449f185119e43847618ba'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a278b6fc9cb440da693e1372f42ce0d'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a7f9b9e8de242f5a5195746770bac97'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                            value: 'none'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3a92bb59828742b88ccb81bab30f2f46'
                        key: {
                            name: 'cmdb_ci'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3ac744da2a7042b0829f8eb6b6b2931c'
                        key: {
                            name: 'incident'
                            element: 'u_carbon_impact_kg'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3b6915b21fc64e759d5e7a558cbcbc98'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                            value: 'ci_power_reduction'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f143fe46a8b434ead29c410134c153a'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                            value: 'ci_power_reduction'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '41085b1c7d2a47e3a6ac3f2433522e31'
                        key: {
                            name: 'cmdb_ci'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '421e930b100a4aa798aaa2f9f2131cd6'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '42efdc82a12c4f4d840e0bb8bcea910f'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'carbon_saved_kg'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '45628d3c4f6e4afa8e9bbc7bfd605c25'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '458120e232704e68a97ba6f0182ad2c3'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '47c3873376d14a4ba1d00a7db1f3806c'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4f45a3fd57da4e7a970ad1f737a39818'
                        key: {
                            name: 'change_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ff19c2c5fe849d7a03c8399cb00aaab'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'energy_kwh'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ffab0d848fb4441b9c41ec3fc12bf8b'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'ai_insight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '57764bf98199441b8b4df2ca25f9c1f6'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_type'
                            value: 'change'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58d7dfade6df4687ba8f920f1bc6a783'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'duration_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5a0abe0e071e41c799bcf8b89e2f28f2'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5ae25e3f54b645ae9742023686dfa32d'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                            value: 'none'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e32cc43775549548a119b80e98f4094'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5f7b938f5b8546e98846cb6c05b66cac'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5f841c8c3d0a429aad2de6c256d91595'
                        key: {
                            name: 'change_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5fe517a4264b4f0f83bd09a4c2804055'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                            value: 'travel_avoided'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '61b0fccf1302428d8505179396ed99ce'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67b094fdfa32473694b89de550612e4a'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'travel_km'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6c9f10fa60a34fdd88b1e4a539f270d7'
                        key: {
                            name: 'change_request'
                            element: 'u_green_processed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '773a5dec821447e3bdb15a6e7e03b04f'
                        key: {
                            name: 'x_1119239_greenops/main.js.map'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7d414b364fe64fa583d7dc72ed65c070'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e1a57688ab44271ae7b0793f3a4e8a5'
                        key: {
                            name: 'incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80748261c28b4fc78181ee23c167b724'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '81808b69e3ba4004a4bb33b919dcb7be'
                        key: {
                            role: {
                                id: '29083daabfd84f4ba16840ad7f0b40da'
                                key: {
                                    name: 'x_1119239_greenops.admin'
                                }
                            }
                            contains: {
                                id: 'ad17ca71716d421eba7f9bcb3b8cc7ab'
                                key: {
                                    name: '282bf1fac6112285017366cb5f867469'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84621e6cee224b8e98a21dbef0d51ea7'
                        key: {
                            name: 'change_request'
                            element: 'u_green_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84c4b1bb03244f608bab51a8b18d5c94'
                        key: {
                            name: 'change_request'
                            element: 'u_carbon_impact_kg'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '84d3aeb5ad7245b4a2329a6c8f7099f7'
                        key: {
                            name: 'cmdb_ci'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '862320fa841e42fdbe57ca98cd1f45d0'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'ci_power_kw'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88f547346cb648bea2bccaac92ab7bb5'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'is_manual'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8918912449a5490290a7a6d65743f23e'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8a66ee6700024254a1b8ee78dcbc95f3'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c4de7c92ce14e13ad4446f17418f533'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8d055d98ac6e41fb8767ceca6c85e9cb'
                        key: {
                            application_file: '3552255528484423aa3f9d1cd0a8bca3'
                            source_artifact: 'b276081ae4b84ac5a89fbaa5b24b972f'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8edb6201dd594c5d9835c2dd3b29e1e2'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'ai_insight'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '90bde9ad5416454a98d439062ddbd754'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'ci_power_kw'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '97d0e50463ce4fd1ba8a5473d35c66b6'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_sys_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a01dbddf6b5f4892bf59bd5a0a6e6961'
                        key: {
                            name: 'cmdb_ci'
                            element: 'u_power_consumption_kw'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a10ba27660a64a7791f1230b223cd44f'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a44c7c7f12ee4e70be07dfb05228da78'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                            value: 'none'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a7ffedf49697482f9a21b7ee30e5a407'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'log_month'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a9a807da0a2248fa8003d3cefdf1c472'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                            value: 'remote_resolution'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'b276081ae4b84ac5a89fbaa5b24b972f'
                        key: {
                            name: 'x_1119239_greenops_it_carbon_hq.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b41dd7211c8f41adafbce34c4cca7fdd'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b536136a5abd414395f3c434b439f905'
                        key: {
                            application_file: '2bfd019f36224b33a8801b298579560a'
                            source_artifact: 'b276081ae4b84ac5a89fbaa5b24b972f'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b640ac7ba44e4a81be656506bf9d1ccb'
                        key: {
                            application_file: '773a5dec821447e3bdb15a6e7e03b04f'
                            source_artifact: 'b276081ae4b84ac5a89fbaa5b24b972f'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b7ed42bab73342d08d57e401973112a5'
                        key: {
                            name: 'cmdb_ci'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcb97d059e4b4f7ea0aa25bc7aa235b1'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'travel_km'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c02f716b88084d23b6edbbc1af79db10'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'assignment_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'c36406cdba6e40368b83f684cace16d2'
                        key: {
                            category: 'x_1119239_greenops_carbon_log'
                            prefix: 'GCL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c37533e7e93145b08c4c74de57d33b43'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'summary_mode'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c3c46c4e1b804678a2a5d960a3cade82'
                        key: {
                            name: 'change_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c3cfdded71de45b1a79c2f243e0bc6dd'
                        key: {
                            name: 'incident'
                            element: 'u_green_action_type'
                            value: 'remote_resolution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca524db5190349c3ae4aa6086e9397fc'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'recommendation_json'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'caff1985ad9345ab84a41d2f01d9247e'
                        key: {
                            name: 'incident'
                            element: 'u_green_processed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cbbf1250de1a4457a6f04a1b885410ef'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                            value: 'remote_resolution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cfb0de1eb90b44dfa65860210da1961d'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'energy_kwh'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd2b96bd0dca94e6fb9f72b4bff66ee8b'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'carbon_saved_kg'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd3e7f2662de440109a6696419705183a'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                            value: 'deferred_change'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4468646dbdf478cbf35a344c513885a'
                        key: {
                            name: 'change_request'
                            element: 'u_green_summary'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6e7a8d2ca7d4dd8b86137547edaffb8'
                        key: {
                            name: 'cmdb_ci'
                            element: 'u_power_consumption_kw'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e0954f63a14a451c9f57c294b3eab5bd'
                        key: {
                            name: 'x_1119239_greenops.viewer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e31320938e6540bca64830438ce6ab77'
                        key: {
                            name: 'incident'
                            element: 'u_green_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e61311caf0fc4d12b3d4a759c436ff00'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7f6a64951534ca3b97b34a13d8aee30'
                        key: {
                            name: 'change_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e8e9b047e6e74bec8039f0b278f4746d'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_type'
                            value: 'incident'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ea9e8c91b4214cdf8aa3be8d7908c51e'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'green_action_type'
                            value: 'ci_power_reduction'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebb3f664944644c3a29b59f852ff0ae8'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'net_carbon_kg'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ec29e60b7d7c410a9d49f97d1207a40c'
                        key: {
                            name: 'incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed6cfa572f884a22a32bbf651598e80c'
                        key: {
                            name: 'incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eeb16da06dc4452997f5a9ffdc1a7f99'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'source_sys_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f1297888028949fd815d7cbfcbbe75db'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'duration_hours'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f1ac07db33f4433a8b4ed3d4df154a3e'
                        key: {
                            name: 'change_request'
                            element: 'u_green_action_type'
                            value: 'travel_avoided'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb3867d9e44043159544c32812a9fee3'
                        key: {
                            name: 'incident'
                            element: 'u_green_processed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff9c7d43b6e5436588a899ff02541499'
                        key: {
                            name: 'x_1119239_greenops_carbon_log'
                            element: 'carbon_spent_kg'
                        }
                    },
                ]
            }
        }
    }
}
